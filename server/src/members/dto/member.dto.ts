import { IsString, IsNumber, IsEnum, IsOptional, IsArray, Min, Max } from 'class-validator';

export class CreateMemberDto {
  @IsString()
  name: string;

  @IsEnum(['male', 'female'])
  gender: 'male' | 'female';

  @IsNumber()
  @Min(18)
  @Max(60)
  age: number;

  @IsString()
  education: string;

  @IsString()
  income: string;

  @IsNumber()
  @Min(140)
  @Max(200)
  height: number;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  photos?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  hobbies?: string[];

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  partnerRequirements?: {
    ageRange?: [number, number];
    education?: string[];
    income?: string;
    heightRange?: [number, number];
    hobbies?: string[];
  };
}

export class UpdateMemberDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(['male', 'female'])
  gender?: 'male' | 'female';

  @IsOptional()
  @IsNumber()
  @Min(18)
  @Max(60)
  age?: number;

  @IsOptional()
  @IsString()
  education?: string;

  @IsOptional()
  @IsString()
  income?: string;

  @IsOptional()
  @IsNumber()
  @Min(140)
  @Max(200)
  height?: number;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  photos?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  hobbies?: string[];

  @IsOptional()
  @IsString()
  bio?: string;
}
