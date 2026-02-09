import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  create(createPostDto: CreatePostDto) {
    return this.prisma.post.create({ data: createPostDto });
  }

  findAll() {
    return this.prisma.post.findMany({ include: { author: true } });
  }

  async findOne(id: string) {
    const post = await this.prisma.post.findUnique({ 
      where: { id },
      include: { author: true } 
    });
    if (!post) throw new NotFoundException('Post Not Found');
    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    try {
      return await this.prisma.post.update({
        where: { id },
        data: updatePostDto,
      });
    } catch {
      throw new NotFoundException('Post Not Found');
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.post.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Post Not Found');
    }
  }
}
