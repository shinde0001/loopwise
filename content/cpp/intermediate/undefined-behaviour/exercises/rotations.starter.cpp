#include <iostream>

int main() {
    int total = 0;
    int count = 0;
    int n = 0;
    while (std::cin >> n) {
        total += n;
        count++;
    }
    std::cout << "stations: " << count << ", rotations: " << total << "\n";
    return 0;
}
