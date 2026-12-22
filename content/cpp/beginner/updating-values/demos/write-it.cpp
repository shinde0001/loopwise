#include <iostream>
#include <utility>

int main() {
    int load = 1040;

    load += 82;
    std::cout << "One more guest: " << load << "\n";

    load -= 15;
    std::cout << "Without the bag: " << load << "\n";
    return 0;
}
