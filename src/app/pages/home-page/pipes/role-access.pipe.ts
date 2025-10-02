import { Pipe, PipeTransform } from '@angular/core';
import { getItem } from '../../../shared/utils/persistent-storage.utils';
import { USER_ROLE } from '../../../shared/constants/app.constants';

@Pipe({
  name: 'roleAccess',
})
export class RoleAccessPipe implements PipeTransform {
  transform(value: unknown, allowedRoles: string[]): unknown {
    const currentUserRole = getItem(USER_ROLE);

    if (!currentUserRole) return false;

    if (Array.isArray(allowedRoles)) {
      return allowedRoles.includes(currentUserRole);
    }

    return currentUserRole === allowedRoles;
  }
}
