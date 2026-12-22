#include <iostream>
#include <vector>

int main() {
    std::vector<int> guests;
    int n = 0;
    while (std::cin >> n) {
        guests.push_back(n);
    }

    // guests[0] belongs to 8 o'clock, guests[1] to 9 o'clock, and so on.
    std::cout << guests.size() << " hours\n";
    return 0;
}
