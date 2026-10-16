/**
 * MongoDB Schema Definition for visa_applications collection
 * Built using Mongoose for Node.js
 */

import mongoose, { Schema, Document } from 'mongoose';

export interface IVisaApplication extends Document {
  name: string;
  applicationNumber: string;
  email: string;
  phone: string;
  issuingAuthority: string;
  purposeOfVisit: string;
  dateOfBirth: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  salary: number;
  status: 'Approved' | 'Pending' | 'Rejected' | 'Under Review';
  createdAt: Date;
  updatedAt: Date;
}

const VisaApplicationSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    applicationNumber: {
      type: String,
      required: [true, 'Application Number is required'],
      unique: true,
      trim: true,
      uppercase: true,
      index: true, // Faster lookups by application number
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    issuingAuthority: {
      type: String,
      required: [true, 'Issuing authority is required'],
      trim: true,
    },
    purposeOfVisit: {
      type: String,
      required: [true, 'Purpose of visit is required'],
      trim: true,
    },
    dateOfBirth: {
      type: String,
      required: [true, 'Date of Birth is required'],
    },
    passportNumber: {
      type: String,
      required: [true, 'Passport number is required'],
      trim: true,
      uppercase: true,
    },
    passportIssueDate: {
      type: String,
      required: [true, 'Passport issue date is required'],
    },
    passportExpiryDate: {
      type: String,
      required: [true, 'Passport expiry date is required'],
    },
    salary: {
      type: Number,
      required: [true, 'Salary is required'],
      min: [0, 'Salary cannot be negative'],
    },
    status: {
      type: String,
      enum: ['Approved', 'Pending', 'Rejected', 'Under Review'],
      default: 'Pending',
      required: true,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
    collection: 'visa_applications',
  }
);

// Prevent compiling model multiple times
export const VisaApplicationModel =
  mongoose.models.VisaApplication ||
  mongoose.model<IVisaApplication>('VisaApplication', VisaApplicationSchema);
