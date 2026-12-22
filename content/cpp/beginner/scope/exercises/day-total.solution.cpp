#include <iostream>

int add_load(int total, int load) {
    return total + load;
}

int main() {
    int rides = 0;
    std::cin >> rides;
    int total = 0;
    for (int i = 1; i <= rides; i++) {
        int load = 0;
        std::cin >> load;
        total = add_load(total, load);
    }
    std::cout << "Total: " << total << " kg\n";
    return 0;
}
