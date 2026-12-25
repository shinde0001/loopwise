#include <iostream>
#include <unordered_set>

int main() {
    std::unordered_set<int> bookings;
    std::cout << "Most allowed load: " << bookings.max_load_factor() << "\n";
    int grew = 0;
    for (int i = 0; i < 10000; ++i) {
        std::size_t before = bookings.bucket_count();
        bookings.insert(i);
        if (bookings.bucket_count() != before) {
            ++grew;
        }
    }
    std::cout << "Load now not above 1: " << (bookings.load_factor() <= 1.0f ? "yes" : "no") << "\n";
    std::unordered_set<int> planned;
    planned.reserve(10000);
    int planned_grew = 0;
    for (int i = 0; i < 10000; ++i) {
        std::size_t before = planned.bucket_count();
        planned.insert(i);
        if (planned.bucket_count() != before) {
            ++planned_grew;
        }
    }
    std::cout << "Grew without reserve: " << (grew > 0 ? "yes" : "no") << "\n";
    std::cout << "Grew after reserve: " << planned_grew << " times\n";
    return 0;
}
