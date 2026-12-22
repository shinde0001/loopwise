#include <iostream>

int main() {
    int load = 900;
    const int total = 1900 + load;
    load = 1000;
    std::cout << total << " " << load << "\n";

    return 0;
}
