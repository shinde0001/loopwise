#include <iostream>
#include <map>
#include <optional>

// Gives the seats of a cabin, or -1 if there is no such cabin.
int seats_of(const std::map<int, int>& cabins, int number) {
    auto found = cabins.find(number);
    if (found == cabins.end()) {
        return -1;
    }
    return found->second;
}

int main() {
    std::map<int, int> cabins = {{1, 8}, {2, 4}, {3, 0}};
    int number = 0;
    while (std::cin >> number) {
        int seats = seats_of(cabins, number);
        std::cout << "Cabin " << number << ": " << seats << " seats\n";
    }
    return 0;
}
