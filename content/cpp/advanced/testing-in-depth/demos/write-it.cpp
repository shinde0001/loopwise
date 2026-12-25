#include <iostream>
#include <random>

// Gives the seats back that are free after a booking. Never below 0.
int free_after(int free_seats, int booked) {
    int left = free_seats - booked;
    return left < 0 ? 0 : left;
}

int main() {
    std::mt19937 random(11);
    int broken = 0;
    for (int i = 0; i < 1000; i++) {
        int free_seats = static_cast<int>(random() % 50);
        int booked = static_cast<int>(random() % 60);
        int left = free_after(free_seats, booked);
        if (left < 0 || left > free_seats) {
            broken++;
        }
    }
    std::cout << "1000 cases, broken: " << broken << "\n";
    return 0;
}
