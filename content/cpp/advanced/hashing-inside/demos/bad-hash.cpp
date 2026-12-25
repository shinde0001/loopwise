#include <cstddef>
#include <iostream>
#include <unordered_set>

long long comparisons = 0;

struct Booking {
    int number = 0;
    bool operator==(const Booking& other) const {
        ++comparisons;
        return number == other.number;
    }
};

struct GoodHash {
    std::size_t operator()(const Booking& b) const {
        return std::hash<int>{}(b.number);
    }
};

struct BadHash {
    std::size_t operator()(const Booking&) const {
        return 7;
    }
};

int main() {
    std::unordered_set<Booking, GoodHash> good;
    for (int i = 1; i <= 2000; ++i) {
        good.insert(Booking{i});
    }
    long long with_good = comparisons;
    comparisons = 0;
    std::unordered_set<Booking, BadHash> bad;
    for (int i = 1; i <= 2000; ++i) {
        bad.insert(Booking{i});
    }
    std::cout << "Good hash: " << with_good << " comparisons\n";
    std::cout << "Bad hash: " << comparisons << " comparisons\n";
    return 0;
}
