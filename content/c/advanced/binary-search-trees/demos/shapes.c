#include <stdio.h>
#include <stdlib.h>

struct Node {
    int number;
    struct Node *left;
    struct Node *right;
};

struct Node *insert(struct Node *root, int number) {
    if (root == NULL) {
        struct Node *node = malloc(sizeof *node);
        if (node == NULL) {
            return NULL;
        }
        node->number = number;
        node->left = NULL;
        node->right = NULL;
        return node;
    }
    if (number < root->number) {
        root->left = insert(root->left, number);
    } else if (number > root->number) {
        root->right = insert(root->right, number);
    }
    return root;
}

int height(const struct Node *root) {
    if (root == NULL) {
        return 0;
    }
    int left = height(root->left);
    int right = height(root->right);
    return 1 + (left > right ? left : right);
}

long total_looks(const struct Node *root, int n) {
    long looks = 0;
    for (int want = 0; want < n; want++) {
        const struct Node *node = root;
        while (node != NULL) {
            looks++;
            if (want == node->number) {
                break;
            }
            node = want < node->number ? node->left : node->right;
        }
    }
    return looks;
}

void free_tree(struct Node *root) {
    if (root == NULL) {
        return;
    }
    free_tree(root->left);
    free_tree(root->right);
    free(root);
}

int main(void) {
    int n = 1000;
    int numbers[1000];
    for (int i = 0; i < n; i++) {
        numbers[i] = i;
    }
    struct Node *ordered = NULL;
    for (int i = 0; i < n; i++) {
        ordered = insert(ordered, numbers[i]);
    }
    printf("in order:  height %4d, all searches %7ld looks\n", height(ordered), total_looks(ordered, n));
    unsigned int seed = 12345;
    for (int i = n - 1; i > 0; i--) {
        seed = seed * 1103515245u + 12345u;
        int j = (int)((seed >> 16) % (unsigned int)(i + 1));
        int spare = numbers[i];
        numbers[i] = numbers[j];
        numbers[j] = spare;
    }
    struct Node *mixed = NULL;
    for (int i = 0; i < n; i++) {
        mixed = insert(mixed, numbers[i]);
    }
    printf("mixed up:  height %4d, all searches %7ld looks\n", height(mixed), total_looks(mixed, n));
    free_tree(ordered);
    free_tree(mixed);
    return 0;
}
