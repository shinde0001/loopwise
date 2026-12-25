#include <iostream>
#include <map>
#include <string>

template <typename T>
class Tally {
public:
    void add(const T& value) { counts_[value]++; }
    std::size_t different() const { return counts_.size(); }
    T most_often() const {
        T best = counts_.begin()->first;
        int most = 0;
        for (const auto& [value, count] : counts_) {
            if (count > most) {
                best = value;
                most = count;
            }
        }
        return best;
    }

private:
    std::map<T, int> counts_;
};

template <typename T>
void report(const std::string& name, const Tally<T>& tally) {
    std::cout << name << ": " << tally.different() << " different";
    if (tally.different() > 0) {
        std::cout << ", most often " << tally.most_often();
    }
    std::cout << "\n";
}

int main() {
    Tally<int> wind;
    Tally<std::string> status;
    std::string kind = "";
    while (std::cin >> kind) {
        if (kind == "wind") {
            int value = 0;
            std::cin >> value;
            wind.add(value);
        } else if (kind == "status") {
            std::string value = "";
            std::cin >> value;
            status.add(value);
        }
    }
    report("wind", wind);
    report("status", status);
    return 0;
}
