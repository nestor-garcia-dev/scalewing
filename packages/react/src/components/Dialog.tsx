'use client';

import { useId } from 'react';

import { cx } from '../class-names.js';
import { dialogSheetClass } from '../css/css-dialog.js';
import {
  type DialogAppearance,
  dialogAppearances,
  dialogBandedClass,
} from '../css/css-dialog-banded.js';
import { dialogCanvasClass } from '../css/css-dialog-canvas.js';
import { dialogEndClass } from '../css/css-dialog-end.js';
import {
  dialogFillHeightClass,
  dialogTabbedClass,
  dialogTabsClass,
} from '../css/css-dialog-tabbed.js';
import { dialogTopClass } from '../css/css-dialog-top.js';
import {
  type DialogPlacement,
  dialogPlacements,
} from '../css/dialog-placement.js';
import {
  dialogGrabberClass,
  dialogHasGrabberClass,
} from '../css/css-dialog-grabber.js';
import { spacingClassNames } from '../spacing-classes.js';
import { useDialogCloseRequests } from './dialog-close-requests.js';
import { type DialogProps } from './dialog/dialog-props.js';
import { DialogBody } from './dialog/DialogBody.js';
import { DialogFooter } from './dialog/DialogFooter.js';
import { DialogTitle } from './dialog/DialogTitle.js';
import {
  assertDialogProps,
  type DialogRole,
  type DialogSize,
  dialogSizes,
} from './dialog/validate.js';
import { hasSlot } from './slot.js';
import { Stack } from './Stack.js';

export { dialogAppearances, type DialogAppearance };
export { dialogSizes, type DialogRole, type DialogSize };
export { dialogPlacements, type DialogPlacement };
export type { DialogProps, DialogTitleLevel } from './dialog/dialog-props.js';

export function Dialog({
  'aria-describedby': describedBy,
  appearance = 'glass',
  canvas = 'default',
  children,
  className,
  closeLabel,
  description,
  fillHeight = false,
  footer,
  footerStart,
  icon,
  role,
  summary,
  onCancel,
  onClose,
  onKeyDown,
  onPointerDown,
  onSubmit,
  open,
  placement = 'center',
  sheetBelow,
  sheetGrabber = false,
  size = 'md',
  scrollKey,
  status,
  tabs,
  title,
  titleLevel = 3,
  ...rest
}: DialogProps) {
  assertDialogProps({
    appearance,
    canvas,
    description,
    placement,
    role,
    sheetBelow,
    sheetGrabber,
    size,
    summary,
  });
  const titleId = useId();
  const descriptionId = useId();
  // Nothing, or blank words, leaves the line out, as in ActionBar.
  const hasStatus =
    status !== undefined &&
    status !== null &&
    status !== false &&
    !(typeof status === 'string' && !status.trim());
  const hasFooter =
    Boolean(footer) || hasSlot(footerStart) || Boolean(summary) || hasStatus;
  const hasTabs = hasSlot(tabs);
  const { nodeRef, handlers } = useDialogCloseRequests({
    open,
    onClose,
    onCancel,
    onKeyDown,
    onPointerDown,
    onSubmit,
  });

  return (
    <dialog
      {...rest}
      ref={nodeRef}
      aria-describedby={
        describedBy ?? (description ? descriptionId : undefined)
      }
      aria-labelledby={titleId}
      className={cx(
        'sw-dialog',
        size !== 'md' && `sw-dialog-${size}`,
        sheetBelow && dialogSheetClass(sheetBelow),
        appearance === 'banded' && dialogBandedClass,
        canvas === 'grouped' && dialogCanvasClass,
        sheetGrabber && dialogHasGrabberClass,
        placement === 'end' && dialogEndClass,
        placement === 'top' && dialogTopClass,
        hasTabs && dialogTabbedClass,
        fillHeight && dialogFillHeightClass,
        ...spacingClassNames({ padding: 5 }),
        className,
      )}
      role={role === 'alertdialog' ? 'alertdialog' : undefined}
      {...handlers}
    >
      {sheetGrabber ? (
        <span aria-hidden="true" className={dialogGrabberClass} />
      ) : null}
      <Stack gap={4}>
        <DialogTitle
          banded={appearance === 'banded'}
          closeLabel={closeLabel}
          description={description}
          descriptionId={descriptionId}
          icon={icon}
          id={titleId}
          level={titleLevel === 2 ? 2 : 3}
          onClose={onClose}
          title={title}
        />
        {hasTabs ? (
          <>
            <div className={dialogTabsClass}>{tabs}</div>
            <DialogBody scrollKey={scrollKey}>{children}</DialogBody>
          </>
        ) : (
          children
        )}
        {hasFooter ? (
          <DialogFooter
            start={hasSlot(footerStart) ? footerStart : undefined}
            status={hasStatus ? status : undefined}
            summary={summary}
          >
            {footer}
          </DialogFooter>
        ) : null}
      </Stack>
    </dialog>
  );
}
