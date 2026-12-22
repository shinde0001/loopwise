#include <iostream>

int main() {
    int temp = 0;
    int coldest = 0;
    int round = 0;

    while (std::cin >> temp) {
        round++;
        if (round == 1 || temp < coldest) {
            coldest = temp;
        }
        std::cout << "[round " << round << ": temp " << temp << ", coldest " << coldest << "]\n";
    }
    std::cout << "Coldest: " << coldest << "\n";
    return 0;
}
