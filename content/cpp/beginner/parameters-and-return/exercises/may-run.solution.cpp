#include <iostream>

bool may_run(int wind, int load) {
    return wind < 60 && load <= 2000;
}

int main() {
    int wind = 0;
    int load = 0;
    int rides = 0;
    while (std::cin >> wind >> load) {
        if (may_run(wind, load)) {
            std::cout << "run\n";
            rides++;
        } else {
            std::cout << "stop\n";
        }
    }
    std::cout << "Rides: " << rides << "\n";
    return 0;
}
