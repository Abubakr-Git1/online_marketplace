import Products from '../schemas/products.schema.js';
import { ApiError } from '../utils/custom-error.js';
import { successRes } from '../utils/success-responce.js';
import { errorRes } from '../utils/error-responce.js';

class ProductsController {
    async create(req, res){
        try {
            const { name } = req.body;
            const existsProduct = await Products.findOne({ name });
            if (existsProduct) {
                throw new ApiError('Product name already exists', 409);
            }
            const newProduct = await Products.create(req.body);
            return successRes(res, newProduct, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async findAll(_req, res){
        try {
            const products = await Products.find();
            return successRes(res, products);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async findOne(req, res){
        try {
            const product = await Products.findById(req.params?.id);
            if (!product) {
                throw new ApiError('Product not found', 404);
            }
            return successRes(res, product);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async update(req, res){
        try {
            const product = await Products.findById(req.params?.id);
            if (!product) {
                throw new ApiError('Product not found', 404);
            }
            const updateProduct = await Products.findByIdAndUpdate(req.params.id, req.body, { new:true })
            return successRes(res, updateProduct);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async remove(req, res){
        try {
            const product = await Products.findById(req.params?.id);
            if (!product) {
                throw new ApiError('Product not found', 404);
            }
            await Products.findByIdAndDelete(req.params.id,)
            return successRes(res, {});
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new ProductsController();