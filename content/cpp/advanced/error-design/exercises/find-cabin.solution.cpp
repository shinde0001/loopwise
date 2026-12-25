#include <iostream>
#include <map>
#include <optional>

std::optional<int> seats_of(const std::map<int, int>& cabins, int number) {
    auto found = cabins.find(number);
    if (found == cabins.end()) {
        return std::nullopt;
    }
    return found->second;
}

int main() {
    std::map<int, int> cabins = {{1, 8}, {2, 4}, {3, 0}};
    int number = 0;
    while (std::cin >> number) {
        std::optional<int> seats = seats_of(cabins, number);
        if (seats) {
            std::cout << "Cabin " << number << ": " << *seats << " seats\n";
        } else {
            std::cout << "Cabin " << number << ": no such cabin\n";
        }
    }
    return 0;
}
