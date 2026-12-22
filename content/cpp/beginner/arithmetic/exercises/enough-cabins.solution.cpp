#include <iostream>

int main() {
    int guests = 0;
    int seats = 0;
    std::cin >> guests >> seats;

    int raised = guests + seats - 1;
    std::cout << "Cabins: " << raised / seats << "\n";
    return 0;
}
