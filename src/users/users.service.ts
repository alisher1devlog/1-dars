import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Users, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(Users.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async createUser(payload: Partial<Users>) {
    const exists = await this.userModel.findOne({ email: payload.email });

    if (exists) {
      throw new BadRequestException('Email already exists');
    }
    const newUser = await this.userModel.create(payload);

    console.log(payload);

    return {
      success: true,
      data: newUser,
      message: 'User created successfully',
    };
  }

  async findAll() {
    const users = await this.userModel.find().populate('posts');

    return {
      success: true,
      data: users,
    };
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id).populate('posts');

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      success: true,
      data: user,
    };
  }

  async update(id: string, payload: Partial<Users>) {
    const updatedUser = await this.userModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!updatedUser) {
      throw new NotFoundException('User not found');
    }

    return {
      success: true,
      data: updatedUser,
      message: 'User updated successfully',
    };
  }

  async remove(id: string) {
    const deletedUser = await this.userModel.findByIdAndDelete(id);

    if (!deletedUser) {
      throw new NotFoundException('User not found');
    }

    return {
      success: true,
      message: 'User deleted successfully',
    };
  }
}
