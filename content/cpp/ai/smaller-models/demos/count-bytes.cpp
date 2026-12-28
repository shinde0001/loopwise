#include <iomanip>
#include <iostream>

int main() {
    std::cout << "hidden numbers  bytes at 32 bit, 8 bit, 4 bit\n";
    for (int hidden : {1, 8, 64, 1024}) {
        long long numbers = 6LL * hidden + 1;
        std::cout << std::setw(6) << hidden << std::setw(8) << numbers << std::setw(16) << numbers * 4
                  << std::setw(7) << numbers << std::setw(7) << (numbers * 4 + 7) / 8 << "\n";
    }
    long long big = 7000000000LL;
    std::cout << "7 billion numbers: " << big * 4 / 1000000000 << " GB, " << big / 1000000000 << " GB, "
              << big / 2 / 1000000000.0 << " GB\n";
    return 0;
}
