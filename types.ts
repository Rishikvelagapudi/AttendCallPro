export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  phoneNumber: string;
}

export interface AttendanceState {
  presentRollNumbers: Set<string>;
}

export enum AppTab {
  MANAGE_STUDENTS = 'manage',
  MARK_ATTENDANCE = 'mark',
  ABSENTEE_REPORT = 'report',
}
