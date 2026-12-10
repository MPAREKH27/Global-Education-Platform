export interface CmsTemplateFile {
  id: string;
  platform: 'Shopify' | 'WordPress';
  filename: string;
  language: 'liquid' | 'php';
  title: string;
  description: string;
  code: string;
}

export const CMS_TEMPLATE_FILES: CmsTemplateFile[] = [
  {
    id: 'shopify-catalog-section',
    platform: 'Shopify',
    filename: 'sections/meridian-course-catalog.liquid',
    language: 'liquid',
    title: 'Shopify OS 2.0 Course Storefront Section',
    description:
      'Drop-in Shopify Liquid section rendering courses from a collection with discipline filtering, subscription badge pricing, and Ajax Cart drawer triggers.',
    code: `{% comment %}
  Meridian Academy — Shopify Online Store 2.0 Course Catalog Section
  Assigns products tagged with discipline metadata and supports subscription selling plans.
{% endcomment %}

<section class="meridian-catalog" data-section-id="{{ section.id }}">
  <div class="meridian-container">
    <header class="meridian-catalog__header">
      <div>
        <h2>{{ section.settings.heading | escape }}</h2>
        <p>{{ section.settings.subheading | escape }}</p>
      </div>
      <div class="meridian-filters" role="tablist" aria-label="Course disciplines">
        <button type="button" class="is-active" data-filter="all">All Disciplines</button>
        <button type="button" data-filter="computer-science">Computer Science</button>
        <button type="button" data-filter="global-business">Global Business</button>
        <button type="button" data-filter="product-design">Product Design</button>
      </div>
    </header>

    <div class="meridian-grid">
      {% assign course_collection = collections[section.settings.collection] %}
      {% for product in course_collection.products limit: section.settings.products_limit %}
        {% assign discipline = product.metafields.meridian.discipline.value | default: 'General' %}
        {% assign credit_hours = product.metafields.meridian.credit_hours.value | default: 18 %}
        <article class="meridian-card" data-discipline="{{ discipline | handleize }}">
          <a href="{{ product.url }}" class="meridian-card__media">
            {% if product.featured_image %}
              {{ product.featured_image | image_url: width: 800 | image_tag: loading: 'lazy', alt: product.title }}
            {% endif %}
          </a>
          <div class="meridian-card__body">
            <p class="meridian-card__meta">
              {{ discipline }} &middot; {{ credit_hours }} Credit Hours
            </p>
            <h3 class="meridian-card__title">
              <a href="{{ product.url }}">{{ product.title | escape }}</a>
            </h3>
            <p class="meridian-card__instructor">
              {{ product.metafields.meridian.instructor.value }}
            </p>
            <div class="meridian-card__footer">
              <span class="meridian-price">{{ product.price | money }}</span>
              {% form 'product', product, data-meridian-add-form: '' %}
                <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
                {% if product.selling_plan_groups.size > 0 %}
                  <input type="hidden" name="selling_plan" value="{{ product.selling_plan_groups[0].selling_plans[0].id }}">
                {% endif %}
                <button type="submit" class="meridian-btn-primary">
                  Enroll Now
                </button>
              {% endform %}
            </div>
          </div>
        </article>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Meridian Course Catalog",
  "settings": [
    { "type": "text", "id": "heading", "label": "Section Heading", "default": "Featured Global Courses" },
    { "type": "text", "id": "subheading", "label": "Subheading", "default": "Accredited cohorts with verified credentials." },
    { "type": "collection", "id": "collection", "label": "Courses Collection" },
    { "type": "range", "id": "products_limit", "min": 3, "max": 12, "step": 3, "default": 6, "label": "Courses to show" }
  ],
  "presets": [{ "name": "Meridian Course Catalog" }]
}
{% endschema %}`
  },
  {
    id: 'shopify-subscription-checkout',
    platform: 'Shopify',
    filename: 'sections/meridian-subscription-plans.liquid',
    language: 'liquid',
    title: 'Shopify Selling Plan Membership Matrix',
    description:
      'Liquid section pairing Shopify Subscriptions Selling Plan APIs with a Monthly/Annual cadence selector for Global Pro memberships.',
    code: `{% comment %}
  Meridian Academy — Shopify Selling Plans Subscription Selector
{% endcomment %}

<section class="meridian-plans" id="subscriptions">
  <div class="meridian-container">
    <div class="meridian-plans__controls">
      <h2>Membership Subscriptions</h2>
      <div class="meridian-cadence-toggle" data-cadence="annual">
        <button type="button" data-set-cadence="monthly">Monthly</button>
        <button type="button" class="is-active" data-set-cadence="annual">Annual (Save 20%)</button>
      </div>
    </div>

    <div class="meridian-plans-grid">
      {% for block in section.blocks %}
        {% assign plan_product = all_products[block.settings.plan_product] %}
        <div class="meridian-plan-card" {{ block.shopify_attributes }}>
          <h3>{{ block.settings.tier_name | escape }}</h3>
          <p class="meridian-plan-audience">{{ block.settings.audience | escape }}</p>
          <div class="meridian-plan-price">
            <span data-price-monthly>{{ block.settings.monthly_price }}</span>
            <span data-price-annual>{{ block.settings.annual_price }}</span>
            <span>/ month</span>
          </div>
          <ul>
            <li>{{ block.settings.access_limit | escape }}</li>
            <li>{{ block.settings.certificate_limit | escape }}</li>
          </ul>
          {% if plan_product != blank %}
            <form method="post" action="/cart/add">
              <input type="hidden" name="id" value="{{ plan_product.selected_or_first_available_variant.id }}">
              {% if plan_product.selling_plan_groups.size > 0 %}
                <input type="hidden" name="selling_plan" value="{{ plan_product.selling_plan_groups[0].selling_plans[0].id }}">
              {% endif %}
              <button type="submit" class="meridian-btn-primary">Subscribe</button>
            </form>
          {% endif %}
        </div>
      {% endfor %}
    </div>
  </div>
</section>`
  },
  {
    id: 'wordpress-lms-plugin',
    platform: 'WordPress',
    filename: 'wp-content/plugins/meridian-lms/meridian-academy-lms.php',
    language: 'php',
    title: 'WordPress Custom LMS Plugin (Courses, Subscriptions & Certificates)',
    description:
      'Complete WordPress plugin registering the meridian_course post type, WooCommerce order enrollment webhook, progress REST endpoint, and verifiable certificate serial generator.',
    code: `<?php
/**
 * Plugin Name: Meridian Academy LMS
 * Description: Global Education Platform with online courses, student dashboard shortcode, WooCommerce subscriptions, and verifiable certificates.
 * Version: 1.0.0
 * Author: Meridian Academy
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class Meridian_Academy_LMS {

    public function __construct() {
        add_action( 'init', array( $this, 'register_course_post_type' ) );
        add_action( 'rest_api_init', array( $this, 'register_rest_routes' ) );
        add_action( 'woocommerce_order_status_completed', array( $this, 'grant_course_enrollment' ) );
        add_shortcode( 'meridian_student_dashboard', array( $this, 'render_student_dashboard' ) );
        add_shortcode( 'meridian_verify_certificate', array( $this, 'render_certificate_verifier' ) );
    }

    public function register_course_post_type() {
        register_post_type( 'meridian_course', array(
            'labels'       => array( 'name' => 'Courses', 'singular_name' => 'Course' ),
            'public'       => true,
            'has_archive'  => true,
            'show_in_rest' => true,
            'supports'     => array( 'title', 'editor', 'thumbnail', 'custom-fields' ),
            'menu_icon'    => 'dashicons-welcome-learn-more',
        ) );
    }

    public function register_rest_routes() {
        register_rest_route( 'meridian/v1', '/lessons/complete', array(
            'methods'             => 'POST',
            'permission_callback' => function () { return is_user_logged_in(); },
            'callback'            => array( $this, 'handle_lesson_complete' ),
        ) );

        register_rest_route( 'meridian/v1', '/certificates/verify/(?P<code>[A-Z0-9-]+)', array(
            'methods'             => 'GET',
            'permission_callback' => '__return_true',
            'callback'            => array( $this, 'verify_certificate_code' ),
        ) );
    }

    public function grant_course_enrollment( $order_id ) {
        $order   = wc_get_order( $order_id );
        $user_id = $order ? $order->get_user_id() : 0;
        if ( ! $user_id ) return;

        $enrolled = (array) get_user_meta( $user_id, '_meridian_enrolled_courses', true );
        foreach ( $order->get_items() as $item ) {
            $course_id = (int) get_post_meta( $item->get_product_id(), '_linked_meridian_course_id', true );
            if ( $course_id && ! in_array( $course_id, $enrolled, true ) ) {
                $enrolled[] = $course_id;
            }
        }
        update_user_meta( $user_id, '_meridian_enrolled_courses', array_values( array_filter( $enrolled ) ) );
    }

    public function handle_lesson_complete( WP_REST_Request $request ) {
        $user_id   = get_current_user_id();
        $course_id = absint( $request->get_param( 'course_id' ) );
        $lesson_id = sanitize_text_field( $request->get_param( 'lesson_id' ) );

        $progress = (array) get_user_meta( $user_id, "_meridian_progress_{$course_id}", true );
        if ( ! in_array( $lesson_id, $progress, true ) ) {
            $progress[] = $lesson_id;
            update_user_meta( $user_id, "_meridian_progress_{$course_id}", $progress );
        }

        $total_lessons = absint( get_post_meta( $course_id, '_meridian_total_lessons', true ) );
        $certificate   = null;

        if ( $total_lessons > 0 && count( $progress ) >= $total_lessons ) {
            $certificate = $this->issue_certificate( $user_id, $course_id );
        }

        return rest_ensure_response( array(
            'completedLessons' => $progress,
            'certificate'      => $certificate,
        ) );
    }

    private function issue_certificate( $user_id, $course_id ) {
        $certs = (array) get_user_meta( $user_id, '_meridian_certificates', true );
        if ( isset( $certs[ $course_id ] ) ) {
            return $certs[ $course_id ];
        }
        $code = 'MA-' . gmdate( 'Y' ) . '-' . strtoupper( substr( wp_hash( $user_id . ':' . $course_id ), 0, 4 ) );
        $record = array(
            'code'       => $code,
            'course_id'  => $course_id,
            'title'      => get_the_title( $course_id ),
            'issued_at'  => current_time( 'Y-m-d' ),
        );
        $certs[ $course_id ] = $record;
        update_user_meta( $user_id, '_meridian_certificates', $certs );
        update_option( "meridian_cert_{$code}", array_merge( $record, array( 'user_id' => $user_id ) ), false );
        return $record;
    }

    public function verify_certificate_code( WP_REST_Request $request ) {
        $code   = sanitize_text_field( $request->get_param( 'code' ) );
        $record = get_option( "meridian_cert_{$code}" );
        if ( ! $record ) {
            return new WP_Error( 'not_found', 'Certificate code not found.', array( 'status' => 404 ) );
        }
        $user = get_userdata( $record['user_id'] );
        return rest_ensure_response( array(
            'verified'    => true,
            'code'        => $record['code'],
            'studentName' => $user ? $user->display_name : 'Graduate',
            'courseTitle' => $record['title'],
            'issuedAt'    => $record['issued_at'],
        ) );
    }

    public function render_student_dashboard() {
        if ( ! is_user_logged_in() ) {
            return '<p>Please sign in to access your Meridian Academy student dashboard.</p>';
        }
        $user_id  = get_current_user_id();
        $enrolled = (array) get_user_meta( $user_id, '_meridian_enrolled_courses', true );
        ob_start();
        include plugin_dir_path( __FILE__ ) . 'templates/student-dashboard-template.php';
        return ob_get_clean();
    }

    public function render_certificate_verifier() {
        return '<div id="meridian-cert-verifier" data-endpoint="' . esc_url( rest_url( 'meridian/v1/certificates/verify/' ) ) . '"></div>';
    }
}

new Meridian_Academy_LMS();`
  },
  {
    id: 'wordpress-dashboard-template',
    platform: 'WordPress',
    filename: 'wp-content/plugins/meridian-lms/templates/student-dashboard-template.php',
    language: 'php',
    title: 'WordPress Student Dashboard & Certificate Ledger Template',
    description:
      'Template partial rendering active course progress bars, WooCommerce subscription tier status, and earned certificates inside the WordPress dashboard.',
    code: `<?php
/** @var int $user_id */
/** @var array $enrolled */
$current_user = wp_get_current_user();
$certificates = (array) get_user_meta( $user_id, '_meridian_certificates', true );
$has_pro_sub  = function_exists( 'wcs_user_has_subscription' ) && wcs_user_has_subscription( $user_id, '', 'active' );
?>
<div class="meridian-dashboard">
  <header class="meridian-dashboard__top">
    <div>
      <p class="meridian-kicker">Student Portal</p>
      <h2><?php echo esc_html( $current_user->display_name ); ?></h2>
    </div>
    <div class="meridian-membership-status">
      <strong><?php echo $has_pro_sub ? 'Global Pro Active' : 'Scholar Free Tier'; ?></strong>
    </div>
  </header>

  <section class="meridian-dashboard__courses">
    <h3>Active Course Enrollments</h3>
    <?php foreach ( array_filter( $enrolled ) as $course_id ) :
      $progress = (array) get_user_meta( $user_id, "_meridian_progress_{$course_id}", true );
      $total    = max( 1, absint( get_post_meta( $course_id, '_meridian_total_lessons', true ) ) );
      $pct      = min( 100, round( ( count( $progress ) / $total ) * 100 ) );
    ?>
      <div class="meridian-course-row">
        <div>
          <h4><?php echo esc_html( get_the_title( $course_id ) ); ?></h4>
          <span><?php echo esc_html( count( $progress ) . ' / ' . $total . ' lessons' ); ?></span>
        </div>
        <div class="meridian-progress-bar" aria-valuenow="<?php echo esc_attr( $pct ); ?>">
          <div style="width: <?php echo esc_attr( $pct ); ?>%"></div>
        </div>
        <a href="<?php echo esc_url( get_permalink( $course_id ) ); ?>">Continue Learning</a>
      </div>
    <?php endforeach; ?>
  </section>

  <section class="meridian-dashboard__certificates">
    <h3>Issued Certificates</h3>
    <?php foreach ( $certificates as $cert ) : ?>
      <div class="meridian-cert-row">
        <span><?php echo esc_html( $cert['title'] ); ?></span>
        <code><?php echo esc_html( $cert['code'] ); ?></code>
        <time><?php echo esc_html( $cert['issued_at'] ); ?></time>
      </div>
    <?php endforeach; ?>
  </section>
</div>`
  }
];
