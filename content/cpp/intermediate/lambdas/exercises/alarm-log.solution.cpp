#include <iostream>

int main() {
    int limit = 0;
    std::cin >> limit;
    int alarms = 0;
    auto check = [limit, &alarms](int w) {
        if (w > limit) {
            alarms++;
            std::cout << "alarm " << alarms << ": " << w << "\n";
        }
    };
    int w = 0;
    while (std::cin >> w) {
        check(w);
    }
    std::cout << "alarms: " << alarms << "\n";
    return 0;
}
