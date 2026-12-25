#include <iostream>

struct Summary {
    int count_ = 0;
    int sum_ = 0;
    void add(int value) {
        count_++;
        sum_ += value;
    }
};

void read_all() {
    Summary s;
    int value = 0;
    while (std::cin >> value) {
        if (value < 0) {
            std::cout << "Stop at " << value << "\n";
            return;
        }
        s.add(value);
    }
    std::cout << "End of input\n";
    std::cout << "Values: " << s.count_ << ", sum: " << s.sum_ << "\n";
}

int main() {
    read_all();
    std::cout << "Done\n";
    return 0;
}
