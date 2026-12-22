#include <iostream>

int main() {
    int wind = 0;
    int calm = 0;
    int longest = 0;

    while (std::cin >> wind) {
        if (wind <= 20) {
            calm++;
            if (calm > longest) {
                longest = calm;
            }
        } else {
            calm = 0;
        }
    }
    std::cout << "Longest calm: " << longest << "\n";
    return 0;
}
