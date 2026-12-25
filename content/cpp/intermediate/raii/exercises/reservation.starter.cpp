#include <iostream>

struct Cabin {
    int free_seats_ = 8;
};

void ride(Cabin& cabin, int group) {
    std::cout << "Group of " << group << ": not written yet\n";
    std::cout << cabin.free_seats_ << "\n";
}

int main() {
    Cabin cabin;
    int group = 0;
    while (std::cin >> group) {
        ride(cabin, group);
    }
    std::cout << "Free seats: " << cabin.free_seats_ << "\n";
    return 0;
}
