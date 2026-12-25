#include <future>
#include <iostream>
#include <stdexcept>
#include <vector>

int wind_of(int lift) {
    if (lift < 1 || lift > 9) {
        throw std::runtime_error("no sensor");
    }
    return lift * 7 % 30;
}

int main() {
    std::vector<int> lifts;
    int lift = 0;
    while (std::cin >> lift && lifts.size() < 10) {
        lifts.push_back(lift);
    }
    int answered = 0;
    for (int l : lifts) {
        std::cout << "Lift " << l << ": " << wind_of(l) << " km/h\n";
        answered++;
    }
    std::cout << "Answered: " << answered << " of " << lifts.size() << "\n";
    return 0;
}
