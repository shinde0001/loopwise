size = int(input())
train_share, validation_share = input().split()
# Print: Train: 12
# Print: Validation: 4
# Print: Test: 4
# Train and validation come from the shares (rounded down, use //).
# The test part gets what is left.
