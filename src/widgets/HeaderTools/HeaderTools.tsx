import { IconEye } from '@consta/icons/IconEye';
import { IconForward } from '@consta/icons/IconForward';
import { Button } from '@consta/uikit/Button';

export const HeaderTools: React.FC = () => (
  <div className="flex items-center justify-end gap-2 py-2 px-4 bg-white">
    <Button view="ghost" iconLeft={IconForward} size="s" title="Отменить" />
    <Button view="ghost" iconLeft={IconForward} size="s" title="Вернуть" />
    <Button view="ghost" iconLeft={IconEye} size="s" title="Нечто" />
    <Button view="ghost" iconLeft={IconEye} size="s" title="Предпросмотр" />
  </div>
);
