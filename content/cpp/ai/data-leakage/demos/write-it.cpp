#include <iostream>
#include <vector>

struct Record {
    int card;
    int label;
};

int main() {
    std::vector<Record> train = {{1, 0}, {2, 1}, {3, 7}, {4, 0}, {5, 1}, {6, 7}};
    std::vector<Record> test = {{3, 7}, {7, 0}, {5, 1}, {8, 7}};
    int shared = 0;

    for (const Record& t : test) {
        for (const Record& r : train) {
            if (t.card == r.card) {
                std::cout << "card " << t.card << " is in both parts\n";
                shared++;
                break;
            }
        }
    }
    std::cout << shared << " of " << test.size() << " test records are not new\n";
    return 0;
}
