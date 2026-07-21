PROJECT_DIR := $(CURDIR)

.PHONY: help tree check clean

.PHONY: dev

dev:
	@./scripts/dev.sh


help:
	@echo "Available commands:"
	@echo "  make help    - Show available commands"
	@echo "  make tree    - Show project structure"
	@echo "  make check   - Run TypeScript type checking"
	@echo "  make clean   - Remove temporary files"

tree:
	@tree $(PROJECT_DIR)

check:
	@npm run check

clean:
	@find $(PROJECT_DIR) -type f -name "*.log" -delete
	@find $(PROJECT_DIR) -type d -name ".cache" -exec rm -rf {} +
