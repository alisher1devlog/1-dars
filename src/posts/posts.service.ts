import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PostDocument, Posts } from './schemas/post.schemas';
import { UserDocument, Users } from 'src/users/schemas/user.schema';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Posts.name) private postModel: Model<PostDocument>,
    @InjectModel(Users.name) private userModel: Model<UserDocument>,
  ) {}
  async create(data: any) {
    const user = await this.userModel.findById(data.user);
    if (!user) throw new NotFoundException('User not found');

    const post = await this.postModel.create(data);
    await user.save();

    return post;
  }

  findAll() {
    return this.postModel.find().populate('user');
  }

  findOne(id: string) {
    return this.postModel.findById(id).populate('user');
  }

  update(id: string, data: any) {
    return this.postModel.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id: string) {
    return this.postModel.findByIdAndDelete(id);
  }
}
