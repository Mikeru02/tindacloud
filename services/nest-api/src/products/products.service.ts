import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { CategoriesService } from '../categories/categories.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private categoriesService: CategoriesService,
    private cloudinaryService: CloudinaryService,
  ) {}

  async findAll(merchantId: number, page: number = 1, limit: number = 10, search?: string) {
    const skip = (page - 1) * limit;
    
    const queryBuilder = this.productsRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('product.merchant_id = :merchantId', { merchantId });

    if (search) {
      queryBuilder.andWhere(
        '(product.name ILIKE :search OR product.sku ILIKE :search OR product.price::text ILIKE :search OR category.name ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    const [products, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('product.created_at', 'DESC')
      .getManyAndCount();

    return {
      products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number, merchantId: number) {
    return this.productsRepository.findOne({
      where: { id, merchant_id: merchantId },
    });
  }

  async create(productData: Partial<Product> & { category_name?: string }, file?: any) {
    let categoryId = productData.category_id;

    // If category name is provided instead of ID, find or create the category
    if (productData.category_name && !categoryId) {
      const category = await this.categoriesService.findOrCreate(productData.category_name);
      categoryId = category.id;
    }

    // Upload image to Cloudinary if provided
    let imageUrl: string | undefined;
    if (file) {
      imageUrl = await this.cloudinaryService.uploadImage(file);
    }

    const product = this.productsRepository.create({
      ...productData,
      category_id: categoryId,
      image_url: imageUrl,
    });
    return this.productsRepository.save(product);
  }

  async update(id: number, merchantId: number, productData: Partial<Product>, file?: any) {
    const existingProduct = await this.findOne(id, merchantId);

    // Upload new image if provided
    let imageUrl = productData.image_url;
    if (file) {
      // Delete old image if exists
      if (existingProduct?.image_url) {
        await this.cloudinaryService.deleteImage(existingProduct.image_url);
      }
      imageUrl = await this.cloudinaryService.uploadImage(file);
    }

    await this.productsRepository.update(
      { id, merchant_id: merchantId },
      {
        ...productData,
        image_url: imageUrl,
      },
    );
    return this.findOne(id, merchantId);
  }

  async remove(id: number, merchantId: number) {
    await this.productsRepository.delete({ id, merchant_id: merchantId });
  }

  async getLowStockProducts(merchantId: number) {
    return this.productsRepository
      .createQueryBuilder('product')
      .where('product.merchant_id = :merchantId', { merchantId })
      .andWhere('product.stock <= product.low_stock_threshold')
      .orderBy('product.stock', 'ASC')
      .getMany();
  }

  async getTotalProducts(merchantId: number) {
    return this.productsRepository.count({
      where: { merchant_id: merchantId },
    });
  }

  async importCSV(file: any, merchantId: number) {
    const csv = require('csv-parser');
    const fs = require('fs');
    const { Readable } = require('stream');

    // Convert buffer to readable stream
    const stream = Readable.from(file.buffer);

    const products: any[] = [];
    const errors: string[] = [];

    return new Promise((resolve, reject) => {
      stream
        .pipe(csv())
        .on('data', (row) => {
          try {
            // Validate required fields
            if (!row.name || !row.price) {
              errors.push(`Missing required fields for row: ${JSON.stringify(row)}`);
              return;
            }

            // Parse numeric fields
            const price = parseFloat(row.price);
            const cost = row.cost ? parseFloat(row.cost) : 0;
            const stock = row.stock ? parseInt(row.stock) : 0;
            const wholesale_price = row.wholesale_price ? parseFloat(row.wholesale_price) : 0;
            const wholesale_count = row.wholesale_count ? parseInt(row.wholesale_count) : 0;
            const low_stock_threshold = row.low_stock_threshold ? parseInt(row.low_stock_threshold) : 10;

            if (isNaN(price) || isNaN(cost) || isNaN(stock)) {
              errors.push(`Invalid numeric values for row: ${JSON.stringify(row)}`);
              return;
            }

            products.push({
              name: row.name,
              sku: row.sku || '',
              category_name: row.category || 'uncategorized',
              price,
              cost,
              stock,
              wholesale_price,
              wholesale_count,
              low_stock_threshold,
              merchant_id: merchantId,
              status: row.status || 'active',
            });
          } catch (err) {
            errors.push(`Error processing row: ${err.message}`);
          }
        })
        .on('end', async () => {
          try {
            if (errors.length > 0) {
              throw new BadRequestException(`CSV parsing errors: ${errors.join('; ')}`);
            }

            if (products.length === 0) {
              throw new BadRequestException('No valid products found in CSV');
            }

            // Create products in bulk
            const createdProducts: Product[] = [];
            for (const productData of products) {
              const created = await this.create(productData);
              createdProducts.push(created);
            }

            resolve({
              success: true,
              imported: createdProducts.length,
              products: createdProducts,
            });
          } catch (err) {
            reject(err);
          }
        })
        .on('error', (err) => {
          reject(new BadRequestException(`Error reading CSV: ${err.message}`));
        });
    });
  }
}
