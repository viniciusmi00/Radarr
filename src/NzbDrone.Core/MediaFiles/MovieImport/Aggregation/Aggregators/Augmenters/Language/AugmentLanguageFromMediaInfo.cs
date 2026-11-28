using System.Collections.Generic;
using System.Linq;
using NzbDrone.Common.Extensions;
using NzbDrone.Core.Download;
using NzbDrone.Core.MediaFiles.MediaInfo;
using NzbDrone.Core.Parser;
using NzbDrone.Core.Parser.Model;

namespace NzbDrone.Core.MediaFiles.MovieImport.Aggregation.Aggregators.Augmenters.Language
{
    public class AugmentLanguageFromMediaInfo : IAugmentLanguage
    {
        private readonly IMatroskaLanguageService _matroskaLanguageService;

        public int Order => 4;
        public string Name => "MediaInfo";

        public AugmentLanguageFromMediaInfo(IMatroskaLanguageService matroskaLanguageService)
        {
            _matroskaLanguageService = matroskaLanguageService;
        }

        public AugmentLanguageResult AugmentLanguage(LocalMovie localMovie, DownloadClientItem downloadClientItem)
        {
            if (localMovie.MediaInfo == null)
            {
                return null;
            }

            var ietfLanguages = _matroskaLanguageService.GetLanguageIetf(localMovie.Path).Audio;

            var audioLanguages = localMovie.MediaInfo.AudioStreams?
                .Select((stream, index) =>
                    ietfLanguages.TryGetValue(index, out var ietf) && ietf.IsNotNullOrWhiteSpace()
                        ? ietf
                        : stream.Language)
                .Distinct()
                .ToList() ?? new List<string>();

            var languages = new List<Languages.Language>();

            foreach (var audioLanguage in audioLanguages)
            {
                var language = IsoLanguages.Find(audioLanguage)?.Language;
                languages.AddIfNotNull(language);
            }

            if (languages.Count == 0)
            {
                return null;
            }

            return new AugmentLanguageResult(languages, Confidence.MediaInfo);
        }
    }
}
