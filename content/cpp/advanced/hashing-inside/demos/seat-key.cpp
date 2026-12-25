#include <cstddef>
#include <iostream>
#include <unordered_set>

struct Seat {
    int cabin = 0;
    int place = 0;
    bool operator==(const Seat& other) const = default;
};

struct SeatHash {
    std::size_t operator()(const Seat& s) const {
        return std::hash<int>{}(s.cabin) * 31 + std::hash<int>{}(s.place);
    }
};

int main() {
    std::unordered_set<Seat, SeatHash> sold;
    sold.insert(Seat{4, 2});
    sold.insert(Seat{4, 3});
    sold.insert(Seat{4, 2});
    std::cout << "Seats sold: " << sold.size() << "\n";
    std::cout << "Cabin 4, place 3 sold: " << (sold.contains(Seat{4, 3}) ? "yes" : "no") << "\n";
    return 0;
}
