#include <iostream>

const int limit = 60;

int next_streak(int streak, int wind) {
    if (wind < limit) {
        return streak + 1;
    }
    return 0;
}

int main() {
    int wind = 0;
    int streak = 0;
    int longest = 0;
    while (std::cin >> wind) {
        streak = next_streak(streak, wind);
        if (streak > longest) {
            longest = streak;
        }
    }
    std::cout << "Longest: " << longest << "\n";
    return 0;
}
