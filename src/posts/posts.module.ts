import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { Posts, PostSchema } from './schemas/post.schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { Users, UserSchema } from 'src/users/schemas/user.schema';
import { PostsController } from './posts.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Posts.name, schema: PostSchema },
      { name: Users.name, schema: UserSchema },
    ]),
  ],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [PostsService],
})
export class PostsModule {}
