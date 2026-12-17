import { connect } from 'react-redux';
import { createSelector } from 'reselect';
import createDimensionsSelector from 'Store/Selectors/createDimensionsSelector';
import DiscoverMovieRow from './DiscoverMovieRow';

function createMapStateToProps() {
  return createSelector(
    (state) => state.settings.ui.item.movieRuntimeFormat,
    (state) => state.settings.ui.item.showRatings,
    createDimensionsSelector(),
    (movieRuntimeFormat, showRatings, dimensions) => {
      return {
        movieRuntimeFormat,
        showRatings,
        isSmallScreen: dimensions.isSmallScreen
      };
    }
  );
}

export default connect(createMapStateToProps)(DiscoverMovieRow);
