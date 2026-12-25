#include <deque>
#include <iostream>

int main() {
    std::deque<int> last;
    int wind = 0;
    while (std::cin >> wind) {
        last.push_back(wind);
        if (last.size() > 3) {
            last.pop_front();
        }
        int strongest = last.front();
        for (int w : last) {
            if (w > strongest) {
                strongest = w;
            }
        }
        std::cout << strongest << "\n";
    }
    return 0;
}
