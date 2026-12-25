#include <iostream>
#include <unordered_map>

struct Cabin {
    int number = 0;
    bool operator==(const Cabin& other) const {
        return number == other.number;
    }
};

int main() {
    std::unordered_map<Cabin, int> guests;
    guests[Cabin{1}] = 12;
    std::cout << guests.size() << "\n";
    return 0;
}
