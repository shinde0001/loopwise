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
    std::unordered_set<Seat, SeatHash> seats;
    int cabin = 0;
    int place = 0;
    int twice = 0;
    while (std::cin >> cabin >> place) {
        if (!seats.insert(Seat{cabin, place}).second) {
            ++twice;
        }
    }
    std::cout << "different seats: " << seats.size() << "\n";
    std::cout << "sold twice: " << twice << "\n";
    return 0;
}
