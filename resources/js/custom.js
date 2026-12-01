(function($) {

    const AICImageComparison = function( $scope, $ ) {

        if ( 'undefined' == typeof $scope ) {
            return;
        }

        $scope.find('.aic-image-container').each(function() {
            var $this = $(this);
            var SliderOrientation = $this.data('orientation');

            $this.twentytwenty({
                default_offset_pct: $this.data('offset'),
                orientation: SliderOrientation,
                before_label: $this.data('before_label'),
                after_label: $this.data('after_label'),
                no_overlay: $this.data('overlay') == "yes" ? false : true,
                click_to_move: $this.data('click_to_move') == "yes",
                move_slider_on_hover: $this.data('onhover') == "yes",
            });

            if (SliderOrientation === 'vertical') {
                $this.closest('.twentytwenty-vertical').find('.txt-options').addClass('aic-vertical');
            } else {
                $this.closest('.twentytwenty-horizontal').find('.txt-options').addClass('aic-horizontal');
            }
        });
    };

    $( window ).on( 'elementor/frontend/init', function () {
        elementorFrontend.hooks.addAction( 'frontend/element_ready/aic-image-comparison.default', AICImageComparison );
    });

})( jQuery );