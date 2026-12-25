#include <iostream>
#include <thread>

int brake_faults = -1;
int door_faults = -1;

void check_brakes() {
    brake_faults = 0;
}

void check_doors() {
    door_faults = 2;
}

int main() {
    std::thread brakes(check_brakes);
    std::thread doors(check_doors);
    brakes.join();
    doors.join();
    std::cout << "Brakes: " << brake_faults << " faults\n";
    std::cout << "Doors: " << door_faults << " faults\n";
    return 0;
}
