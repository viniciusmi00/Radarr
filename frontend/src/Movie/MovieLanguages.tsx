import React from 'react';
import Label from 'Components/Label';
import Popover from 'Components/Tooltip/Popover';
import { kinds, tooltipPositions } from 'Helpers/Props';
import Language from 'Language/Language';
import useLanguageName from 'Language/useLanguageName';
import useMediaManagementSettings from 'Settings/MediaManagement/useMediaManagementSettings';
import translate from 'Utilities/String/translate';

interface MovieLanguagesProps {
  className?: string;
  languages: Language[];
  isCutoffNotMet?: boolean;
}

function MovieLanguages(props: MovieLanguagesProps) {
  const { className, languages, isCutoffNotMet = true } = props;
  const getLanguageName = useLanguageName();
  const mediaManagementSettings = useMediaManagementSettings();

  const localizeAudioLanguageNames =
    mediaManagementSettings?.localizeAudioLanguageNames?.value ?? false;

  // TODO: Typescript - Remove once everything is converted
  if (!languages || languages.length === 0) {
    return null;
  }

  const getDisplayName = (language: Language) => {
    if (localizeAudioLanguageNames && language.identifier) {
      return getLanguageName(language.identifier);
    }

    return language.name;
  };

  if (languages.length === 1) {
    return (
      <Label
        className={className}
        kind={isCutoffNotMet ? kinds.INVERSE : kinds.DEFAULT}
      >
        {getDisplayName(languages[0])}
      </Label>
    );
  }

  return (
    <Popover
      className={className}
      anchor={
        <Label
          className={className}
          kind={isCutoffNotMet ? kinds.INVERSE : kinds.DEFAULT}
        >
          {translate('MultiLanguage')}
        </Label>
      }
      title={translate('Languages')}
      body={
        <ul>
          {languages.map((language) => (
            <li key={language.id}>{getDisplayName(language)}</li>
          ))}
        </ul>
      }
      position={tooltipPositions.LEFT}
    />
  );
}

export default MovieLanguages;
