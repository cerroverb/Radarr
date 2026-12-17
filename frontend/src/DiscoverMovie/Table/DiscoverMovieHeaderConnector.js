import { connect } from 'react-redux';
import { createSelector } from 'reselect';
import { setListMovieTableOption } from 'Store/Actions/discoverMovieActions';
import DiscoverMovieHeader from './DiscoverMovieHeader';

function createMapStateToProps() {
  return createSelector(
    (state) => state.settings.ui.item.showRatings,
    (showRatings) => {
      return {
        showRatings
      };
    }
  );
}

function createMapDispatchToProps(dispatch, props) {
  return {
    onTableOptionChange(payload) {
      dispatch(setListMovieTableOption(payload));
    }
  };
}

export default connect(createMapStateToProps, createMapDispatchToProps)(DiscoverMovieHeader);
