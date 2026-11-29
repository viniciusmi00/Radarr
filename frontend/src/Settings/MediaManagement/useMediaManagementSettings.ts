import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMediaManagementSettings } from 'Store/Actions/settingsActions';
import createSettingsSectionSelector from 'Store/Selectors/createSettingsSectionSelector';
import MediaManagement from 'typings/Settings/MediaManagement';

const SECTION = 'mediaManagement';

type MediaManagementSettingsValues = Partial<
  Record<keyof MediaManagement, { value: unknown }>
>;

function useMediaManagementSettings() {
  const dispatch = useDispatch();

  const { isFetching, isPopulated, settings } = useSelector(
    createSettingsSectionSelector(SECTION)
  );

  useEffect(() => {
    if (!isPopulated && !isFetching) {
      dispatch(fetchMediaManagementSettings());
    }
  }, [dispatch, isFetching, isPopulated]);

  return settings as MediaManagementSettingsValues | undefined;
}

export default useMediaManagementSettings;
