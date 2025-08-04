// Utilidades para manejar permisos y roles

export interface UserPermissions {
  canViewDashboard: boolean;
  canViewBookings: boolean;
  canViewRooms: boolean;
  canViewGuests: boolean;
  canViewPayments: boolean;
  canViewReports: boolean;
  canViewStaff: boolean;
  canViewMaintenance: boolean;
}

export const getRolePermissions = (roleId: number): UserPermissions => {
  switch (roleId) {
    case 0: // admin
      return {
        canViewDashboard: true,
        canViewBookings: true,
        canViewRooms: true,
        canViewGuests: true,
        canViewPayments: true,
        canViewReports: true,
        canViewStaff: true,
        canViewMaintenance: true,
      };
    case 1: // receptionist
      return {
        canViewDashboard: true,
        canViewBookings: true,
        canViewRooms: true,
        canViewGuests: true,
        canViewPayments: false,
        canViewReports: false,
        canViewStaff: false,
        canViewMaintenance: false,
      };
    case 2: // manager
      return {
        canViewDashboard: true,
        canViewBookings: true,
        canViewRooms: true,
        canViewGuests: true,
        canViewPayments: true,
        canViewReports: true,
        canViewStaff: false,
        canViewMaintenance: true,
      };
    default:
      return {
        canViewDashboard: false,
        canViewBookings: false,
        canViewRooms: false,
        canViewGuests: false,
        canViewPayments: false,
        canViewReports: false,
        canViewStaff: false,
        canViewMaintenance: false,
      };
  }
};

export const getRoleName = (roleId: number): string => {
  switch (roleId) {
    case 0:
      return 'Administrador';
    case 1:
      return 'Recepcionista';
    case 2:
      return 'Gerente';
    default:
      return 'Usuario';
  }
};

export const canAccessRoute = (roleId: number, route: string): boolean => {
  const permissions = getRolePermissions(roleId);
  
  switch (true) {
    case route.includes('/admin/dashboard'):
      return permissions.canViewDashboard;
    case route.includes('/admin/bookings'):
      return permissions.canViewBookings;
    case route.includes('/admin/roomslist'):
      return permissions.canViewRooms;
    case route.includes('/admin/guests'):
      return permissions.canViewGuests;
    case route.includes('/admin/payments'):
      return permissions.canViewPayments;
    case route.includes('/admin/reports'):
      return permissions.canViewReports;
    case route.includes('/admin/staff'):
      return permissions.canViewStaff;
    case route.includes('/admin/gestionMantenimiento'):
      return permissions.canViewMaintenance;
    default:
      return false;
  }
};
