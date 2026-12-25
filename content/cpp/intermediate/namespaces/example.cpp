#include <iostream>

namespace valley {
    int max_speed() {
        return 10;
    }
}

namespace north {
    int max_speed() {
        return 8;
    }

    int trip_minutes(int metres) {
        return metres / (max_speed() * 60);
    }
}

int main() {
    std::cout << "Valley: " << valley::max_speed() << " m/s\n";
    std::cout << "North: " << north::max_speed() << " m/s\n";
    std::cout << "Trip: " << north::trip_minutes(2400) << " min\n";
    return 0;
}
