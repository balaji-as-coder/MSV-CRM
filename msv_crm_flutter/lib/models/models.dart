import 'package:flutter/material.dart';

class AppUser {
  const AppUser({
    this.id,
    required this.name,
    required this.email,
    required this.password,
    required this.role,
    required this.avatar,
    this.dealerId,
    this.distributorId,
    this.channelPartnerId,
  });

  final String? id;
  final String name;
  final String email;
  final String password;
  final String role;
  final String avatar;
  final String? dealerId;
  final String? distributorId;
  final String? channelPartnerId;
}

class RoleInfo {
  const RoleInfo(this.label, this.color, this.modules);

  final String label;
  final Color color;
  final List<String> modules;
}

class ModuleInfo {
  const ModuleInfo(this.label, this.icon);

  final String label;
  final IconData icon;
}

class ModuleGroup {
  const ModuleGroup(this.title, this.modules);

  final String? title;
  final List<String> modules;
}

class LeadStatus {
  const LeadStatus(this.id, this.label, this.color);

  final String id;
  final String label;
  final Color color;
}

class Lead {
  const Lead({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
    required this.source,
    required this.status,
    required this.priority,
    required this.city,
    required this.state,
    required this.systemSize,
    required this.value,
    required this.createdAt,
    this.dealerId,
    this.channelPartnerId,
  });

  final String id;
  final String name;
  final String email;
  final String phone;
  final String source;
  final String status;
  final String priority;
  final String city;
  final String state;
  final String systemSize;
  final int value;
  final String createdAt;
  final String? dealerId;
  final String? channelPartnerId;
}

class Project {
  const Project({
    required this.id,
    required this.customerName,
    required this.phone,
    required this.systemSize,
    required this.status,
    required this.progress,
    required this.totalValue,
    required this.city,
    required this.dealerId,
    required this.startDate,
    required this.milestones,
    this.channelPartnerId,
  });

  final String id;
  final String customerName;
  final String phone;
  final String systemSize;
  final String status;
  final int progress;
  final int totalValue;
  final String city;
  final String dealerId;
  final String startDate;
  final List<String> milestones;
  final String? channelPartnerId;
}

class InventoryItem {
  InventoryItem({
    required this.id,
    required this.itemName,
    required this.category,
    required this.brand,
    required this.unit,
    required this.purchasePrice,
    this.globalStock = 1000,
    this.adminWarehouse = 500,
    this.minStock = 50,
    Map<String, int>? distributorStock,
    Map<String, int>? dealerStock,
  })  : distributorStock = distributorStock ?? {'DST-001': 300},
        dealerStock = dealerStock ?? {'DLR-001': 100, 'DLR-002': 100};

  final String id;
  final String itemName;
  final String category;
  final String brand;
  final String unit;
  final int purchasePrice;
  int globalStock;
  int adminWarehouse;
  int minStock;
  Map<String, int> distributorStock;
  Map<String, int> dealerStock;
}

class DirectoryRecord {
  const DirectoryRecord(this.title, this.subtitle, this.meta);

  final String title;
  final String subtitle;
  final String meta;
}

class ActivityItem {
  const ActivityItem(this.title, this.time);

  final String title;
  final String time;
}

class NotificationItem {
  const NotificationItem(this.title, this.subtitle, this.icon, this.color);

  final String title;
  final String subtitle;
  final IconData icon;
  final Color color;
}

class StockRequest {
  StockRequest({
    required this.reqId,
    required this.date,
    required this.requesterId,
    required this.providerId,
    required this.itemId,
    required this.qty,
    required this.status,
    this.remarks,
  });

  final String reqId;
  final String date;
  final String requesterId;
  final String providerId;
  final String itemId;
  final int qty;
  String status;
  final String? remarks;
}

class TaskModel {
  TaskModel({
    required this.id,
    required this.title,
    required this.description,
    required this.assigneeId,
    required this.assigneeName,
    required this.assigneeRole,
    required this.priority,
    required this.status,
    required this.category,
    required this.dueDate,
    this.projectId,
    required this.createdAt,
    this.completedAt,
    this.createdBy,
  });

  final String id;
  final String title;
  final String description;
  final String assigneeId;
  final String assigneeName;
  final String assigneeRole;
  final String priority;
  String status; // pending, in_progress, completed
  final String category;
  final String dueDate;
  final String? projectId;
  final String createdAt;
  String? completedAt;
  final String? createdBy;
}

class CalendarEvent {
  const CalendarEvent({
    required this.id,
    required this.title,
    required this.type,
    required this.date,
    required this.startTime,
    required this.endTime,
    this.projectId,
    this.notes,
    this.createdBy,
  });

  final String id;
  final String title;
  final String
      type; // site_visit, installation, inspection, loan_followup, subsidy, other
  final String date;
  final String startTime;
  final String endTime;
  final String? projectId;
  final String? notes;
  final String? createdBy;
}

class MonthlyRevenue {
  const MonthlyRevenue({
    required this.month,
    required this.revenue,
    required this.expenses,
    required this.commissions,
  });
  final String month;
  final double revenue;
  final double expenses;
  final double commissions;
}

class Expense {
  const Expense({
    required this.category,
    required this.description,
    required this.amount,
    required this.date,
  });
  final String category;
  final String description;
  final double amount;
  final String date;
}

class Invoice {
  const Invoice({
    required this.id,
    required this.customer,
    this.projectId,
    required this.taxableAmount,
    required this.gstAmount,
    required this.totalAmount,
    required this.date,
    required this.status,
    required this.dueDate,
  });
  final String id;
  final String customer;
  final String? projectId;
  final double taxableAmount;
  final double gstAmount;
  final double totalAmount;
  final String date;
  final String status;
  final String dueDate;
}

class PaymentRecord {
  const PaymentRecord({
    required this.customer,
    required this.amount,
    required this.method,
    required this.date,
    required this.status,
  });
  final String customer;
  final double amount;
  final String method;
  final String date;
  final String status;
}

class Subsidy {
  const Subsidy({
    required this.id,
    required this.customerName,
    required this.projectId,
    required this.scheme,
    required this.systemSize,
    required this.subsidyAmount,
    required this.status,
    required this.applicationDate,
    this.approvalDate,
    this.disbursementDate,
  });
  final String id;
  final String customerName;
  final String projectId;
  final String scheme;
  final String systemSize;
  final double subsidyAmount;
  final String status; // pending, approved, disbursed
  final String applicationDate;
  final String? approvalDate;
  final String? disbursementDate;
}

class Loan {
  const Loan({
    required this.id,
    required this.customerName,
    required this.bankName,
    required this.loanAmount,
    required this.interestRate,
    required this.tenure,
    required this.emi,
    required this.status,
    required this.applicationDate,
    this.approvalDate,
    this.disbursementDate,
  });
  final String id;
  final String customerName;
  final String bankName;
  final double loanAmount;
  final double interestRate;
  final int tenure;
  final double emi;
  final String status; // processing, approved, disbursed
  final String applicationDate;
  final String? approvalDate;
  final String? disbursementDate;
}

class Dealer {
  const Dealer({
    required this.id,
    required this.name,
    required this.contactPerson,
    required this.email,
    required this.territory,
    this.distributorId,
    required this.rating,
    required this.status,
    required this.totalLeads,
    required this.convertedLeads,
    required this.revenue,
    required this.commission,
    required this.joinedAt,
  });
  final String id;
  final String name;
  final String contactPerson;
  final String email;
  final String territory;
  final String? distributorId;
  final double rating;
  final String status;
  final int totalLeads;
  final int convertedLeads;
  final double revenue;
  final double commission;
  final String joinedAt;
}

class Employee {
  const Employee({
    required this.id,
    required this.name,
    required this.designation,
    required this.department,
    required this.email,
    required this.phone,
    required this.status,
    required this.tasks,
    required this.completedTasks,
    required this.joinedAt,
  });
  final String id;
  final String name;
  final String designation;
  final String department;
  final String email;
  final String phone;
  final String status;
  final int tasks;
  final int completedTasks;
  final String joinedAt;
}

class Distributor {
  const Distributor({
    required this.id,
    required this.name,
    required this.contactPerson,
    required this.territory,
    required this.totalDealers,
    required this.revenue,
    required this.status,
  });
  final String id;
  final String name;
  final String contactPerson;
  final String territory;
  final int totalDealers;
  final double revenue;
  final String status;
}

class Technician {
  const Technician({
    required this.id,
    required this.name,
    required this.phone,
    required this.skills,
    required this.rating,
    required this.completedProjects,
    required this.status,
  });
  final String id;
  final String name;
  final String phone;
  final List<String> skills;
  final double rating;
  final int completedProjects;
  final String status;
}

class ChannelPartner {
  const ChannelPartner({
    required this.id,
    required this.name,
    required this.contactPerson,
    required this.referrals,
    required this.converted,
    required this.commissionEarned,
    required this.status,
  });
  final String id;
  final String name;
  final String contactPerson;
  final int referrals;
  final int converted;
  final double commissionEarned;
  final String status;
}

class ServiceTicket {
  const ServiceTicket({
    required this.id,
    required this.issue,
    required this.status,
    required this.createdAt,
  });
  final String id;
  final String issue;
  final String status;
  final String createdAt;
}

class WarrantyRecord {
  const WarrantyRecord({
    required this.panelWarranty,
    required this.panelExpiry,
    required this.inverterWarranty,
    required this.inverterExpiry,
    required this.workmanshipWarranty,
    required this.workmanshipExpiry,
  });
  final String panelWarranty;
  final String panelExpiry;
  final String inverterWarranty;
  final String inverterExpiry;
  final String workmanshipWarranty;
  final String workmanshipExpiry;
}

class ActivityLog {
  const ActivityLog({
    required this.action,
    required this.details,
    required this.timestamp,
  });
  final String action;
  final String details;
  final String timestamp;
}

class AppDocument {
  const AppDocument({
    required this.filename,
    required this.type,
    required this.size,
    required this.version,
    required this.uploadedAt,
    this.previewType,
  });
  final String filename;
  final String type;
  final String size;
  final String version;
  final String uploadedAt;
  final String? previewType;
}

class Installation {
  const Installation({
    required this.id,
    required this.customerName,
    required this.systemSize,
    required this.address,
    required this.technicianName,
    required this.status,
    required this.scheduledDate,
    this.notes,
  });

  final String id;
  final String customerName;
  final String systemSize;
  final String address;
  final String technicianName;
  final String status;
  final String scheduledDate;
  final String? notes;
}

class ApprovalRequest {
  const ApprovalRequest({
    required this.id,
    required this.type,
    required this.customerName,
    required this.status,
    required this.submittedByName,
    required this.submittedAt,
    required this.chain,
    required this.comments,
  });

  final String id;
  final String type;
  final String customerName;
  final String status;
  final String submittedByName;
  final String submittedAt;
  final List<Map<String, dynamic>> chain;
  final List<String> comments;
}

class AuditLogEvent {
  const AuditLogEvent({
    required this.date,
    required this.user,
    required this.role,
    required this.action,
    required this.entity,
    required this.entityId,
    this.details,
    this.oldValue,
    this.newValue,
    this.ipAddress,
  });

  final String date;
  final String user;
  final String role;
  final String action;
  final String entity;
  final String entityId;
  final String? details;
  final String? oldValue;
  final String? newValue;
  final String? ipAddress;
}

class AICall {
  const AICall({
    required this.id,
    required this.customerPhone,
    required this.agentId,
    required this.callType,
    required this.duration,
    required this.sentiment,
    required this.startTime,
    required this.status,
    this.summary,
  });

  final String id;
  final String customerPhone;
  final String agentId;
  final String callType;
  final int duration;
  final String sentiment;
  final String startTime;
  final String status;
  final String? summary;
}

class AutomationLog {
  const AutomationLog({
    required this.id,
    required this.workflow,
    required this.trigger,
    required this.status,
    required this.timestamp,
    this.error,
  });

  final String id;
  final String workflow;
  final String trigger;
  final String status;
  final String timestamp;
  final String? error;
}

class KBArticle {
  const KBArticle({
    required this.id,
    required this.category,
    required this.title,
    required this.author,
    required this.date,
    required this.readTime,
  });

  final String id;
  final String category;
  final String title;
  final String author;
  final String date;
  final String readTime;
}

class FranchisePartner {
  const FranchisePartner({
    required this.id,
    required this.name,
    required this.type, // 'Referral', 'Dealer', 'City', 'District', 'State'
    required this.contactPerson,
    required this.phone,
    required this.email,
    required this.territory,
    required this.status,
    this.parentId,
    required this.teamSize,
    required this.installations,
    required this.revenue,
    required this.joinedAt,
  });

  final String id;
  final String name;
  final String type;
  final String contactPerson;
  final String phone;
  final String email;
  final String territory;
  final String status;
  final String? parentId;
  final int teamSize;
  final int installations;
  final double revenue;
  final String joinedAt;
}

