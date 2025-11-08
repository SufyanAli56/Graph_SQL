import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true, // Use in-memory schema first
      playground: true,
    }),
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/my-graph-crud', {
      retryAttempts: 3,
      retryDelay: 1000,
      connectionFactory: (connection) => {
        console.log('✅ MongoDB connected successfully');
        return connection;
      },
    }),
    UsersModule,
  ],
})
export class AppModule {}