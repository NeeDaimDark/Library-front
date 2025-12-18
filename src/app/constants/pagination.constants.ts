export const PAGINATION_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_PER_PAGE: 10,
  PAGE_SIZES: [10, 20, 50, 100],
  MAX_PER_PAGE: 100
};

export const SORT_OPTIONS = [
  { label: 'Title (A-Z)', value: 'title_asc' },
  { label: 'Title (Z-A)', value: 'title_desc' },
  { label: 'Author (A-Z)', value: 'author_asc' },
  { label: 'Author (Z-A)', value: 'author_desc' },
  { label: 'Newest First', value: 'date_desc' },
  { label: 'Oldest First', value: 'date_asc' }
];
