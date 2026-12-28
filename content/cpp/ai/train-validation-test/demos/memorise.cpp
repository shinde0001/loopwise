#include <iostream>
#include <vector>

int memorised(const std::vector<int>& x, const std::vector<int>& y, int shake) {
    for (std::size_t i = 0; i < x.size(); ++i) {
        if (x[i] == shake) {
            return y[i];
        }
    }
    return 1;
}

int main() {
    const std::vector<int> train_x{5, 7, 6, 12, 11, 14};
    const std::vector<int> train_y{1, 1, 1, 0, 0, 0};
    const std::vector<int> new_x{8, 9, 13, 10};
    const std::vector<int> new_y{1, 0, 0, 0};

    int right_train = 0;
    for (std::size_t i = 0; i < train_x.size(); ++i) {
        if (memorised(train_x, train_y, train_x[i]) == train_y[i]) {
            ++right_train;
        }
    }
    int right_new = 0;
    for (std::size_t i = 0; i < new_x.size(); ++i) {
        if (memorised(train_x, train_y, new_x[i]) == new_y[i]) {
            ++right_new;
        }
    }
    std::cout << "on the rides it learned from: " << right_train << " of " << train_x.size() << " right\n";
    std::cout << "on new rides: " << right_new << " of " << new_x.size() << " right\n";
    return 0;
}
