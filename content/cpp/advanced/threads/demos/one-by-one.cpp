#include <iostream>

long count_people(int lift) {
    long people = 0;
    for (int minute = 1; minute <= 600; minute++) {
        people += minute % 10 + lift;
    }
    return people;
}

int main() {
    for (int lift = 0; lift < 3; lift++) {
        std::cout << "Lift " << lift << ": " << count_people(lift) << " people\n";
    }
    return 0;
}
