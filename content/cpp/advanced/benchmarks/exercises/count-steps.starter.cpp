#include <iostream>
#include <vector>

// Steps of a search from the front: every booking that is looked at is one step.
int linear_steps(const std::vector<int>& numbers, int wanted) {
    int steps = 0;
    for (int n : numbers) {
        steps++;
        if (n == wanted) {
            break;
        }
    }
    return steps;
}

// Steps of the binary search of the task: every round of the loop is one step.
int binary_steps(const std::vector<int>& numbers, int wanted) {
    (void)numbers;
    (void)wanted;
    return 0;
}

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<int> numbers;
    for (int i = 0; i < n; i++) {
        numbers.push_back(i * 2);
    }
    long long linear = 0;
    long long binary = 0;
    int wanted = 0;
    while (std::cin >> wanted) {
        linear += linear_steps(numbers, wanted);
        binary += binary_steps(numbers, wanted);
    }
    std::cout << "linear: " << linear << " steps\n";
    std::cout << "binary: " << binary << " steps\n";
    return 0;
}
