<?php

namespace App\Services;

class TemplateRegistryWhitelist
{
    public const REGISTRY = [
        'mulyo' => ['label' => 'Mulyo (Floral)', 'category' => 'Wedding'],
        'timeless_romance' => ['label' => 'Timeless Romance (Floral)', 'category' => 'Wedding'],
        'news' => ['label' => 'News (Editorial)', 'category' => 'Wedding'],
        'garden_jam' => ['label' => 'Garden Jam (Botanical)', 'category' => 'Wedding'],
        'a_garden_we_knew' => ['label' => 'A Garden We Knew (Nostalgic)', 'category' => 'Wedding'],
        'bolon_2' => ['label' => 'Bolon 2 (Culture)', 'category' => 'Wedding'],
        'roxane' => ['label' => 'Roxane (Modern)', 'category' => 'Wedding'],
        'tegel' => ['label' => 'Tegel (Retro)', 'category' => 'Wedding'],
        'mountains' => ['label' => 'Mountains (Alpine)', 'category' => 'Wedding'],
        'rupa_bali' => ['label' => 'Rupa Bali (Culture)', 'category' => 'Wedding'],
        'keshiki' => ['label' => 'Keshiki (Floral)', 'category' => 'Wedding'],
        'letters_in_bloom' => ['label' => 'Letters in Bloom (Modern)', 'category' => 'Wedding'],
        'seomra' => ['label' => 'Seomra (Modern)', 'category' => 'Wedding'],
        'whispering_dawn' => ['label' => 'Whispering Dawn (Floral)', 'category' => 'Wedding'],
        'the_promise' => ['label' => 'The Promise (Romantic)', 'category' => 'Engagement'],
        'our_beginning' => ['label' => 'Our Beginning (Minimalist)', 'category' => 'Engagement'],
        'family_gathering' => ['label' => 'Family Gathering (Traditional)', 'category' => 'Engagement'],
        'happy_little_day' => ['label' => 'Happy Little Day (Kids)', 'category' => 'Birthday'],
        'birthday_bash' => ['label' => 'Birthday Bash (Party)', 'category' => 'Birthday'],
        'golden_moments' => ['label' => 'Golden Moments (Milestone)', 'category' => 'Birthday'],
        'little_muslim' => ['label' => 'Little Muslim (Kids Islamic)', 'category' => 'Khitanan'],
        'barakah_moment' => ['label' => 'Barakah Moment (Emerald Minimalist)', 'category' => 'Khitanan'],
        'festive_family' => ['label' => 'Festive Family (Traditional)', 'category' => 'Khitanan'],
        'little_blessing' => ['label' => 'Little Blessing (Soft Pastel)', 'category' => 'Aqiqah'],
        'barakah_of_life' => ['label' => 'Barakah of Life (Sage Minimalist)', 'category' => 'Aqiqah'],
        'warm_family_moments' => ['label' => 'Warm Family Moments (Family)', 'category' => 'Aqiqah'],
    ];

    public static function isValid(?string $key): bool
    {
        return $key !== null && array_key_exists($key, self::REGISTRY);
    }

    public static function all(): array
    {
        $items = [];
        foreach (self::REGISTRY as $key => $meta) {
            $items[] = [
                'key' => $key,
                'label' => $meta['label'],
                'category' => $meta['category'],
            ];
        }
        return $items;
    }
}
