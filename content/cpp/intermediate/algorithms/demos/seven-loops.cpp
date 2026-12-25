#include <iostream>
#include <vector>

int main() {
    std::vector<int> guests = {12, 0, 25, 30, 8};
    int busy = 0;
    for (int g : guests) {
        if (g > 10) {
            busy++;
        }
    }
    bool all_used = true;
    for (int g : guests) {
        if (g == 0) {
            all_used = false;
            break;
        }
    }
    int most = guests[0];
    for (int g : guests) {
        if (g > most) {
            most = g;
        }
    }
    std::cout << busy << " " << all_used << " " << most << "\n";
    return 0;
}
